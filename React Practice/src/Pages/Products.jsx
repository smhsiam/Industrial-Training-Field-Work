import { useEffect, useState } from 'react'
import Footer from '../components/common/Footer'
import Header from '../components/common/Header'

function Products() {
    const [data, setData] = useState({})
    const [limit, setLimit] = useState(12)
    console.log("🚀 ~ Products ~ limit:", limit)

    const student = {
        name: "Student A",
        id: 5646,
        department: "CSE",
        section: "7B"
    }

    useEffect(() => {
        fetch(`https://dummyjson.com/products?limit=${limit}`)
            .then(res => res.json())
            .then(data => setData(data));
    }, [limit])

    return (
        <>
            <Header menu="This is menu section" />
            <h1 className='text-center text-3xl my-5'>Total Products: {data?.total}</h1>

            {/* show single student info from object */}
            <div className='grid grid-cols-4 gap-5 p-10'>
                {
                    data?.products?.map((product, idx) => (
                        <div className='p-4 border'>
                            <img src={product.thumbnail} alt="" className='h-[150px] mx-auto'/>
                            <h1 className='font-semibold text-xl'>{product.title}</h1>
                            <h1>Brand: {product.brand}</h1>
                            <h1>Price: ${product.price}</h1>
                        </div>
                    ))
                }
            </div>

            <div className='flex justify-center mb-10'>
                <button onClick={()=> setLimit(limit+12)} className='text-lg px-3 py-1.5 cursor-pointer hover:bg-white hover:text-amber-600 border borer-amber-600 bg-amber-600 rounded-md text-white'>Show More</button>
            </div>
            <Footer />
        </>
    )
}

export default Products