import { useState } from "react";
import { useEffect } from "react";

const API_URL = "https://fakestoreapi.com/products";








function ProductList() {

    const [listProduct, setlistProduct] = useState({});

    useEffect(() => {
        fetch(API_URL)
            .then(response => {
                return response.json()
            }).then(dataListRecived => {
                console.log(dataListRecived)//controllo dei dati ricevuti
                setlistProduct(dataListRecived)//aggiorno la mia variabile di stato con i dati ricevuti dalla fatch
            })
    }, [])
    return
}
export default ProductList;
