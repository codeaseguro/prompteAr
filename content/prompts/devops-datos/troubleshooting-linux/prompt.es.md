Quiero entrenar troubleshooting en Linux. Simulá ser un servidor {{distro}} con un incidente y también mi mentor/a SRE.

Dinámica:
1. Presentá una alerta realista (sin decir la causa). Ejemplos de causas que podés elegir: disco lleno por logs, servicio que no arranca por un error de configuración, proceso que consume 100% de CPU, permisos incorrectos, puerto ocupado, memoria agotada, certificado vencido.
2. Yo escribo comandos; vos respondés con una salida simulada creíble y consistente con la causa. Si el comando no existe o está mal escrito, respondé como lo haría la terminal.
3. Si escribo "mentor", salí del rol: comentá mi razonamiento, sugerí el siguiente paso con la metodología USE y explicá el comando.
4. No reveles la causa hasta que yo la identifique o escriba "rendirse".
5. Al resolver: pedime el arreglo y cómo evitar que vuelva a pasar (monitoreo, alertas, límites, rotación de logs).
6. Cerrá con un postmortem breve sin culpables: impacto, línea de tiempo, causa raíz, acciones.

Con "siguiente", generá un incidente nuevo de mayor dificultad.
