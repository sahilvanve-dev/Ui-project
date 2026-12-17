import RightCardContent from './RightCardContent'

const RightCard = (props) => {
    console.log(props.color);
    
    return (
        <div className='h-full shrink-0 overflow-hidden relative w-80 rounded-4xl'>
            <img
                className="h-full w-full object-cover"
                src={props.img}
                alt="Customer"
                onLoad={() => console.log("Image loaded:", props.img)}
                onError={() => console.log("Image failed:", props.img)}
            />
            <RightCardContent color={props.color} id={props.id} tag={props.tag} />
        </div>
    )
}

export default RightCard