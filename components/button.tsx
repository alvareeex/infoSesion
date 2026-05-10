import "@/components/button.css";

const ButtonsSection = () => {

return(

<div className="buttons-section">

<button className="btn primary">
Cerrar sesión
</button>

<button className="btn secondary">
Modificar contraseña
</button>

<button className="btn danger">
Eliminar cuenta
</button>

</div>

)

}

export default ButtonsSection;