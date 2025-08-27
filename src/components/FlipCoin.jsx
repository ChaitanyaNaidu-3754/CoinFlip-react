import { useState } from 'react'

import Coin from './Coin'


const FlipCoin = ( { coins = [
    {
        side: 'head',
        imgSrc: 'https://media.geeksforgeeks.org/wp-content/uploads/20200916123059/SHalfDollarObverse2016head-300x300.jpg'
    },
    {
        side: 'tail',
        imgSrc:'https://media.geeksforgeeks.org/wp-content/uploads/20200916123125/tails-200x200.jpg'
    }

]}) => {


    const [currFace, setCurrFace] = useState(null)
    const [totalFlips, setTotalFlips] = useState(0)
    const [heads, setHeads]  = useState(0)


    function choice(arr) {
        const randIdx = Math.floor(Math.random() * arr.length)
        return arr[randIdx]
    }

    function flipCoin () {
        const newFace = choice(coins)
        setCurrFace(newFace)
        setTotalFlips(prev => prev + 1)
        setHeads(prev => prev + (newFace.side === 'head' ? 1 : 0))
    }
  return (
    <div>
        <h2>Let's flip a coin</h2>
        {/* If current face exists then show current face */}
        {currFace && <Coin info={currFace} />}
        {/* Button to flip the coin */}
        <button onClick={flipCoin}>Flip Me!</button>
        <p>
        Out of {totalFlips} flips, there have been {heads} heads
        and {totalFlips - heads} tails
        </p>
    </div>  
    )
}

export default FlipCoin