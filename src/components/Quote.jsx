import { useEffect, useState } from "react"

export const Quote = ({ count, setCount }) => {
    let [quote, updateQuote] = useState('');
    useEffect(() => {
        const fetchData = async () => {
            try {
                let response = await fetch('https://api.api-ninjas.com/v2/randomquotes?category=happiness&categories=success%2Cinspirational%2Cwisdom', { headers: { 'X-Api-Key': '04wwLtzcVOFQsl0snWGZqMmWSp7UrHUrqZAtGdcF' } })
                let data = await response.json()
                console.log(count)
                console.log(data)
                updateQuote(data[0].quote)
                return data
            }
            catch (error) {
                console.log(error)
            }
        }
        fetchData()
    }, [count])
    return <section className="Quote">
        <h1>Quote</h1>
        <article>
            <p><mark>{quote}</mark></p>
        </article>
        <button className="generate" onClick={() => { setCount(count + 1) }}>Generate</button>
    </section>
}