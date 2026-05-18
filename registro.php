<?php
include 'conexion.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $email      = $_POST['email'];
    $contraseña = $_POST['password'];

    $consulta = $conexion->prepare(
        "INSERT INTO usuarios (email, contraseña) VALUES (?, ?)"
    );
    $consulta->bind_param("ss", $email, $contraseña);

    if ($consulta->execute()) {
        echo "<script>
            alert('Registro exitoso. Ahora inicia sesión.');
            window.location.replace('index.html');
        </script>";
    } else {
        echo "<script>
            alert('Error al registrar: " . $conexion->error . "');
            window.location.replace('registro.html');
        </script>";
    }

    $consulta->close();
    $conexion->close();
}
?>