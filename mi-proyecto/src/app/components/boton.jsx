export default function Boton({ texto, onClick, type = 'button' }) {
    return (
        <button type={type} onClick={onClick}>
            {texto}
        </button>
    )
}