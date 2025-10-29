import { useState, useEffect } from "react";

export const useFetch = (url, dependecy = []) => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // comentario no usefetch teste para o git
  useEffect(() => {
    if(!url) return; // sem url não faz nada

    const fetchData = async() => {
      setLoading(true);
      setError(null)

      try {
        const res = await fetch (url);
        if(!res.ok) throw new Error(`Erro http: &{res.status}`)
          const json = await res.json()
          setData(json)
      } catch (error) {

        console.log("Erro no useEfect")
        setError(error.message)
        
      }

      setLoading(false)

    }
    fetchData()
  }, dependecy)

  return{data, loading, error}

}