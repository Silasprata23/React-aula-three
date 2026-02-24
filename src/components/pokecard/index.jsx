export default function PoKeCard({image, name, type}){
    <article>
        <img src={image} alt={name} />
        <p>{name}</p>
        <p>{type}</p>
    </article>
}