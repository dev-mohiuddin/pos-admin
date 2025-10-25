import React from 'react'

function TopCard({data}) {
  return (
    <div className='dark:bg-cblack1 bg-slate-50 shadow-lg  p-3 flex flex-col gap-3 rounded border'>
      <p>{data.title}</p>
      <h1 className={` text-${data.color} text-2xl font-semibold`}>{data.amount}</h1>
    </div>
  )
}

export default TopCard