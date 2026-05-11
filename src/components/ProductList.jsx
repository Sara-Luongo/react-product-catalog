import { useState } from "react";
import { useEffect } from "react";

const API_URL = "https://fakestoreapi.com/products";



function ProductList() {

    const [listProduct, setlistProduct] = useState([]);

    useEffect(() => {
        fetch(API_URL)
            .then(response => {
                return response.json()
            }).then(dataListRecived => {
                console.log(dataListRecived)//controllo dei dati ricevuti
                setlistProduct(dataListRecived)//aggiorno la mia variabile di stato con i dati ricevuti dalla fatch
            })
    }, [])
    return <div className="container">
        <div className="row">
            {listProduct.map(data => {
                return (<div key={data.id} className="col-12 col-md-6 col-lg-3 mb-4">
                    <div className="card h-100" >
                        <img src={data.image} className="card-img-top" style={{ width: "300px" }} alt="immagine prodotto e-commerce" />
                        <div className="card-body">
                            <h5 className="card-title">{data.title}</h5>
                            <p className="card-text">{data.description}</p>
                            <h1>{`${data.price}$`}</h1>

                        </div>
                    </div>
                </div>
                )
            })}
        </div>
    </div>
}
export default ProductList;
