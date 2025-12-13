type Props ={
    params:{
        projectid:string
    }
}
// const page = ({})=>{

//     return <div className="">project id:{/*projectid*/}</div>
// }
// export default page;
export default async function page({params}:Props){
    const {projectid} = await params;
    return <div className="m-4 ">project id:{projectid}</div>
}