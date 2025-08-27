

const Coin = ({info}) => {
  return (
    <div className='Coin'>
        <img 
            style={{width:'200px', height: '200px'}}
            src={info.imgSrc}
        />
    </div>
  )
}

export default Coin