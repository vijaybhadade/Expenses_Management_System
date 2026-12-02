

const CustomTooltip= ({active,payload,label}) => {

  if(!active || !payload ||payload.length===0)
  {
    return null;
  }
  const incomeData=payload.find((item)=>item.name==="income");
  const expenseData=payload.find((item)=>item.name==="expense");

  return (
    <div className="bg-white border border-gray-300 p-2 rounded-2xl shadow-md">
      <h3 className="font-bold">{label}</h3>
      <p className="text-green-500">{incomeData?.name}: ₹{incomeData?.value?.toLocaleString("en-IN")}</p>
      <p className="text-red-600">{expenseData?.name}: ₹{expenseData?.value?.toLocaleString("en-IN")}</p>
    </div>
  )
}

export default CustomTooltip;
