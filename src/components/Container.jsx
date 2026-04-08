import { Quote } from "./Quote"
import { ScoreBoard } from "./ScoreBoard"
import { useState } from "react";

export const Container = () => {
    let [count, setCount] = useState(0);
    return <main className="Container">
        <ScoreBoard count={count} />
        <Quote count={count} setCount={setCount} />
    </main>
}