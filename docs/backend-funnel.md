# Embudo backend (genérico, agnóstico de framework)

Checklist obligatoria cuando se toca backend (endpoint, controller, servicio, repo, DTO, migración). Orden de validación antes de tocar BD o responder. Sin nombres de dominio, tablas ni roles concretos.

1. **Perímetro y traza**: HTTPS/TLS, rate limiting y filtro de orígenes/cabeceras antes de gastar cómputo. Asigna `request-id` para logs/métricas/trazas.
2. **Autenticación (401)**: valida firma, expiración, emisor y estado (revocado/cuenta activa). Hidrata identidad + tenant en el contexto. Si falla → `401`.
3. **Validación de entrada (400/422)**: schema de body/params/query (tipos, formatos, rangos, requeridos, longitud). Bloquea mass assignment (campos que el cliente no debe fijar). Si falla → `400` o `422`.
4. **Autorización global (403)**: capability/política del rol + tenant/plan habilitado para la acción. Si falta → `403`.
5. **Autorización de recurso/alcance (403/404)**: el id de URL/body debe pertenecer al tenant y al ámbito del solicitante (anti-IDOR). Reforzar también en la query de escritura para evitar race conditions. Si no corresponde → `403` o `404` según criterio del proyecto.
6. **Reglas de dominio (409/422)**: estado actual válido (no cerrado, cupo/saldo, transición legal). Si rompe regla → `409` o `422`.
7. **Persistencia segura**: queries parametrizadas (nunca concatenar strings), escrituras relacionadas en transacción ACID, eventos/colas/notificaciones solo tras commit (o vía outbox).
8. **Salida y auditoría**: DTO de salida sin campos sensibles/internos. Log de auditoría (quién, qué, sobre qué recurso, cuándo, resultado), sobre todo en denegados y acciones sensibles. Responde el HTTP correcto (`200/201/204/400/401/403/404/409/500`).

**Defensa en profundidad**: ningún filtro solo basta. Aunque valides capability al inicio, el alcance sobre el recurso y las restricciones en BD siguen siendo obligatorios (el cliente puede manipular parámetros o llamar directo a la API).
