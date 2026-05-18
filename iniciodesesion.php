<?php
include 'conexion.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {  // ← el } va al FINAL

    $email     = $_POST['email'];
    $contraseña = $_POST['password'];

    $consulta = $conexion->prepare(
        "SELECT * FROM usuarios WHERE email = ? AND contraseña = ?"
    );
    $consulta->bind_param("ss", $email, $contraseña);
    $consulta->execute();
    $resultado = $consulta->get_result();

    if ($resultado->num_rows > 0) {
        echo "<script>
            alert('Bienvenido');
            window.location.replace('verificador.html');
        </script>";
    } else {
        echo "<script>
            alert('Usuario o contraseña incorrectos');
            window.location.replace('index.html');
        </script>";
    }

    $consulta->close();
    $conexion->close();

}  // ← aquí cierra el if correctamente
?>