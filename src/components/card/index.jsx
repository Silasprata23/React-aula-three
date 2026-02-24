import "./style.css"

export default function Card({title, price, src, description, category}) {
    return(
        <div className="card">
            <h2>{title}</h2>
            <p>{price}</p>
            <img src={src} alt={title} />
            <p>{description}</p>
            <p>{category}</p>
            


        </div>
    )
}