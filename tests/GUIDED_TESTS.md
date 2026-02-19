# Prueba guiada rápida — Backend ↔ Frontend

Estos pasos te guían para verificar el flujo registro → login → crear producto (admin).
Hazlos en este orden y pega cualquier respuesta/fallo aquí para que te ayude.

Prerequisitos
- Backend en http://localhost:8000
- Frontend en http://localhost:5173

1) Registrar usuario admin (curl)

```bash
curl -s -X POST http://localhost:8000/users/create \
  -H "Content-Type: application/json" \
  -d '{"id":10,"nombre":"AdminTest","email":"admintest@example.com","password":"secret","rol":"admin"}' | jq
```

Espera respuesta con `user` creado.

2) Loguearse (obtener token)

```bash
curl -s -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=admintest@example.com&password=secret" | jq
```

Guarda `access_token` devuelto.

3) Crear producto usando token

```bash
curl -s -X POST http://localhost:8000/productos/create \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Test Producto","precio":5.5,"descripcion":"Prueba","categoria":"Test"}' | jq
```

4) Verificar /menu

```bash
curl -s http://localhost:8000/menu | jq
```

5) Crear pedido (requiere token)

```bash
curl -s -X POST http://localhost:8000/pedidos/crear \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"mesa_id":1,"producto_id":1,"cantidad":1}' | jq
```

6) Consultar pedidos de mesa

```bash
curl -s http://localhost:8000/pedidos/mesa/1 \
  -H "Authorization: Bearer <TOKEN>" | jq
```

Si algo falla, copia el error aquí y lo reviso contigo.
