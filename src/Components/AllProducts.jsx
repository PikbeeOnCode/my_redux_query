import React from 'react'
import { useGetAllProductsQuery } from '../App/service/dummyData'

const AllProducts = () => {
  const {data,isError,isLoading} = useGetAllProductsQuery();
  
 if(isError){
  return <h1> its a error</h1>
 }

 if(isLoading){
  return <h1> its loading </h1>
 }
  
  return (
    
      <div>
        {
          data?.products.map((p)=>(
            <React.Fragment key={p.id}>
              <h1 key={p.id}>{p.title}</h1>
              <p>{p.description}</p>
            </React.Fragment>
          )
          )
        }
      </div>
  )
}

export default AllProducts
