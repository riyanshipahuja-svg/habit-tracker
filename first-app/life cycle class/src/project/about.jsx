import{useNavigate} from "react-router-dom";
function About(){
    const navigate= useNavigate()
    let{username}=useParams()
    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log("hello")
        navigate('/contact')
    }
    return(
        <div>
            About
            <form action=""></form>
        </div>
    )
}