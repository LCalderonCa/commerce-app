# ajustes.ps1 (version 4) - reaplica los ajustes propios despues de regenerar con JHipster
# Uso: en la raiz del proyecto ejecutar  .\ajustes.ps1
# Se puede ejecutar varias veces (no duplica cambios).
# Desarrollo con H2 en archivo (sin PostgreSQL ni Docker), API en 9999.
# Consola H2: http://localhost:9999/h2-console
#   JDBC URL: jdbc:h2:file:./target/h2db/db/commerceApp   Usuario: commerceApp   Clave: (vacia)
Set-Location $PSScriptRoot
$ErrorActionPreference = "Stop"
$utf8 = New-Object System.Text.UTF8Encoding($false)
function Leer($p) { [IO.File]::ReadAllText((Resolve-Path $p).Path, $utf8) }
function Escribir($p, $t) { [IO.File]::WriteAllText((Resolve-Path $p).Path, $t, $utf8) }

# 1. API en 9999, sin datos de relleno (faker) y carga del seed en H2
$f = "src\main\resources\config\application-dev.yml"
Escribir $f ((Leer $f) `
    -replace 'port: 8080', 'port: 9999' `
    -replace 'base-url: http://127\.0\.0\.1:8080', 'base-url: http://127.0.0.1:9999' `
    -replace 'contexts: dev, faker', 'contexts: dev')

foreach ($s in "src\main\resources\config\liquibase\changelog\99999999999999_seed_datos.xml",
               "src\main\resources\config\liquibase\data\seed-datos-h2.sql") {
    if (-not (Test-Path $s)) { throw "Falta $s" }
}
$f = "src\main\resources\config\liquibase\master.xml"
$t = Leer $f
if ($t -notmatch '99999999999999_seed_datos') {
    $t = $t -replace '</databaseChangeLog>',
        ('    <include file="config/liquibase/changelog/99999999999999_seed_datos.xml" relativeToChangelogFile="false"/>' + "`n</databaseChangeLog>")
    Escribir $f $t
}
Write-Host "1. H2, puerto 9999, sin faker y seed: OK"

# 2. Catalogo publico (lectura abierta, escritura solo ADMIN)
$f = "src\main\java\pe\commerce\app\config\SecurityConfiguration.java"
$t = Leer $f
if ($t -notmatch '/api/productos') {
    $rutas = '"/api/productos", "/api/productos/**", "/api/categorias", "/api/categorias/**", "/api/marcas", "/api/marcas/**", "/api/producto-imagens", "/api/producto-imagens/**"'
    $nuevo = "                    .requestMatchers(HttpMethod.GET, $rutas).permitAll()`n" +
             "                    .requestMatchers($rutas).hasAuthority(AuthoritiesConstants.ADMIN)`n"
    $t = $t -replace '(?m)^(\s*\.requestMatchers\("/api/\*\*"\)\.authenticated\(\))', ($nuevo + '$1')
}
if ($t -notmatch '/api/tienda/publico') {
    $t = $t -replace '(?m)^(\s*\.requestMatchers\("/api/\*\*"\)\.authenticated\(\))', ('                    .requestMatchers("/api/tienda/publico/**").permitAll()' + "`n" + '$1')
}
if ($t -notmatch 'sameOrigin') {
    $t = $t -replace '(?m)^(\s*http\.authorizeHttpRequests\(authz -> authz\.requestMatchers\("/h2-console/\*\*"\)\.permitAll\(\)\);)',
        ('$1' + "`n" + '            http.headers(headers -> headers.frameOptions(frame -> frame.sameOrigin())); // la consola H2 usa frames')
}
Escribir $f $t
Write-Host "2. Catalogo publico y API de tienda: OK"

# 3. Roles SUPERVISOR y OPERADOR
$f = "src\main\resources\config\liquibase\data\authority.csv"
$t = (Leer $f).TrimEnd()
foreach ($r in "ROLE_SUPERVISOR", "ROLE_OPERADOR") { if ($t -notmatch $r) { $t += "`n$r" } }
Escribir $f ($t + "`n")

$f = "src\main\java\pe\commerce\app\security\AuthoritiesConstants.java"
$t = Leer $f
if ($t -notmatch 'SUPERVISOR') {
    $t = $t -replace '(public static final String USER = "ROLE_USER";)',
        "`$1`n`n    public static final String SUPERVISOR = `"ROLE_SUPERVISOR`";`n`n    public static final String OPERADOR = `"ROLE_OPERADOR`";"
    Escribir $f $t
}
Write-Host "3. Roles: OK"

# 4. Auditoria automatica (createdBy, createdDate, lastModifiedBy, lastModifiedDate)
#    Usa el @EnableJpaAuditing que JHipster ya trae en DatabaseConfiguration.
$imports = "import org.springframework.data.annotation.CreatedBy;`n" +
           "import org.springframework.data.annotation.CreatedDate;`n" +
           "import org.springframework.data.annotation.LastModifiedBy;`n" +
           "import org.springframework.data.annotation.LastModifiedDate;`n" +
           "import org.springframework.data.jpa.domain.support.AuditingEntityListener;`n"
$n = 0
foreach ($e in Get-ChildItem "src\main\java\pe\commerce\app\domain\*.java") {
    $t = [IO.File]::ReadAllText($e.FullName, $utf8)
    if ($t -notmatch '@Column\(name = "created_by"' -or $t -match '@CreatedBy') { continue }
    $t = $t -replace '(?m)^(package [^;]+;\r?\n)', ('$1' + "`n" + $imports)
    $t = $t -replace '(?m)^@Entity\r?$', "@Entity`n@EntityListeners(AuditingEntityListener.class)"
    $t = $t -replace '@Column\(name = "created_by", length = 50\)', "@CreatedBy`n    @Column(name = `"created_by`", length = 50, updatable = false)"
    $t = $t -replace '@Column\(name = "created_date"\)', "@CreatedDate`n    @Column(name = `"created_date`", updatable = false)"
    $t = $t -replace '@Column\(name = "last_modified_by", length = 50\)', "@LastModifiedBy`n    @Column(name = `"last_modified_by`", length = 50)"
    $t = $t -replace '@Column\(name = "last_modified_date"\)', "@LastModifiedDate`n    @Column(name = `"last_modified_date`")"
    [IO.File]::WriteAllText($e.FullName, $t, $utf8)
    $n++
}
Write-Host "4. Auditoria: $n entidades actualizadas"

Write-Host "Ajustes aplicados"
