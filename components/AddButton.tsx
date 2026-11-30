import { Button } from '@mui/material'
import { useRouter } from 'next/navigation'
import AddIcon from '@mui/icons-material/Add';

type Props = {
    name:string,
    href?:string,
    setOpen?:React.Dispatch<React.SetStateAction<boolean>>,
    setEditId?:React.Dispatch<React.SetStateAction<string | null>>
}

const AddButton = ({setEditId,setOpen,name,href}:Props) => {
    const router = useRouter()

    return (
        <Button 
    type='button' 
    size='large'
    onClick={() =>{
        if(href) {
            router.push(href)
        }
        if(setOpen && setEditId){
            setOpen(true)
            setEditId(null)
        }
    }}
    sx={{
        bgcolor:"#4354DC",
        color:"white",
        width:155,
        mr:"40px"
    }}>
        <AddIcon sx={{mr:1}}/>
        {name}
    </Button>
    )
}

export default AddButton