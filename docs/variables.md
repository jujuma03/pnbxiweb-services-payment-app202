## Variables

Se debe personalizar las variables por cada ambiente en el directorio `iac/resource/envs/`

| Nombre | Tipo | Detalle | Ejemplo |
|--------|------|---------|---------|
| `accountId` | `number` | Id de la cuenta de Amazon AWS en donde se desplegara la infraestructura | `"123456789012"` |
| `bucket_name` | `string` | Nombre del bucket host spa | `"us-west-2-s3-dev-devops-frontend"` |
| `folder_paths` | `string` | Nombre del folder a crear | `"spa"` |
