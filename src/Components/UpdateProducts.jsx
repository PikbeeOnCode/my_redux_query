import React from 'react'
import { useUpdateProductMutation } from '../App/service/dummyData'

const UpdateProducts = ({productId}) => {
    const [updateProduct,{data,error,isloading}] = useUpdateProductMutation();

    if(error){
        <h1>{error}</h1>
    }

    if(isloading){
        <h1>is loading</h1>
    }

    const handleUpdateProduct = async()=>{
        try {
            const updatedProductData = {
                title:"title updated",
                category:"anime"
            }

            await updateProduct({
                id:productId,
                updatedProduct:updatedProductData,
            })
        } catch (err) {
             console.error("error add new prodct",err)
        }
    }


  return (
    <div>
        <h1> title:{data?.title}</h1>
      <h1> category:{data?.category}</h1>
      <h1>description:{data?.description}</h1>
      <button onClick={handleUpdateProduct} disabled={isloading} > update product</button>
    </div>
  )
}

export default UpdateProducts
