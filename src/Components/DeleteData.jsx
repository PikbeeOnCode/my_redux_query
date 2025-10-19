import React from 'react'
import { useDeleteProductMutation } from '../App/service/dummyData'

const DeleteData = ({productId}) => {

    const [deleteProduct,{data,error,isLoading}] = useDeleteProductMutation();
     if(error){
        <h1>{error}</h1>
    }

    if(isLoading){
        <h1>is loading</h1>
    }

    const handleDeleteProduct = async()=>{
        try {
            await deleteProduct(productId)
            
        } catch (err) {
            console.error("error deleting prodct",err)
        }
    }
  return (
    <div>
     <h1>{data?.title?`${data.title} sucessfully deleted`:""}</h1>
     <button onClick={handleDeleteProduct} disabled={isLoading}>delete product</button>
    </div>
  )
}

export default DeleteData
