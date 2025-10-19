import React from 'react'
import {useAddNewProductMutation}  from '../App/service/dummyData.js'

const Addproducts = () => {

    const  [addNewproduct,{data,error,isLoading}] = useAddNewProductMutation();

    if(error){
        return <h1> errrrorrrrrr</h1>
    }

    if(isLoading){
        return <h1> loading..............</h1>
    }

    const handleNewProduct = async()=>{
        try {
            const newProductData ={
                id:1,
                title:"amazing laptop",
                description:"A laptop is a portable computer that you can easily carry and use anywhere"
            };
           await addNewproduct(newProductData)
        } catch (err) {
            console.error("error add new prodct",err)
        }
    }
    

  return (
    <div>
      <h1> title:{data?.title}</h1>
      <h1> category:{data?.category}</h1>
      <h1>description:{data?.description}</h1>
      <button onClick={handleNewProduct} disabled={isLoading}>
        add new product
      </button>
    </div>
  )
}

export default Addproducts
