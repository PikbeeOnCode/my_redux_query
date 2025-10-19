import React from 'react'
import { useGetProductByIdQuery } from '../App/service/dummyData'
const Specificproducts = () => {

    const {data,isError,isLoading} = useGetProductByIdQuery(100);
    console.log(data);
 if(isError){
  return <h1> its a error</h1>
 }

 if(isLoading){
  return <h1> its loading </h1>
 }
  
  return (
    <div>
      <h1> title:{data?.title}</h1>
      <h1> category:{data?.category}</h1>
      <h1>description:{data?.description}</h1>
    </div>
  )
}

export default Specificproducts
