"use client";

import { cn } from "@/lib/utils"
import { useState } from "react"
import { insertData, getData } from "../../actions"

const cardContent = {
  title: "Lorem ipsum dolor",
  description:
    "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nostrum, hic ipsum! Qui dicta debitis aliquid quo molestias explicabo iure!",
}

const CardBody = ({ className = "p-4" }) => (
  <div className={cn("text-start", className)}>
    <h3 className="text-lg font-bold mb-1 text-foreground">
      {cardContent.title}
    </h3>
    <p className="text-muted-foreground">
      {cardContent.description}
    </p>
  </div>
)

export const SimpleCard_V3 = () => {
  const Icon = ({ className, ...rest }: any) => {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        width={24}
        height={24}
        strokeWidth="1"
        stroke="currentColor"
        {...rest}
        className={cn("absolute text-muted-foreground", className)}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
      </svg>
    )
  }
  return (
    <div>
      <div className="border border-dashed border-border relative">
        <Icon className="-top-3 -left-3" />
        <Icon className="-top-3 -right-3" />
        <Icon className="-bottom-3 -left-3" />
        <Icon className="-bottom-3 -right-3" />
        <CardBody className="p-6" />
      </div>
    </div>
  )
}

export default function IndexPage() {
  const [name, setName] = useState("")
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  const handleInsert = async () => {
    if (!name.trim()) return
    setLoading(true)
    try {
      await insertData(name)
      setName("")
      alert("Data inserted successfully!")
    } catch (error: any) {
      alert("Error inserting data: " + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleFetch = async () => {
    setLoading(true)
    try {
      const result = await getData()
      setData(result)
    } catch (error: any) {
      alert("Error fetching data: " + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4">
      <SimpleCard_V3 />
      <div className="mt-8 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Test Neon Database</h2>
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name"
            className="flex-1 px-3 py-2 border border-border rounded"
          />
          <button
            onClick={handleInsert}
            disabled={loading}
            className="px-4 py-2 bg-primary text-primary-foreground rounded disabled:opacity-50"
          >
            Insert
          </button>
        </div>
        <button
          onClick={handleFetch}
          disabled={loading}
          className="px-4 py-2 bg-secondary text-secondary-foreground rounded disabled:opacity-50"
        >
          Fetch Data
        </button>
        <div className="mt-4">
          <h3 className="font-bold">Data:</h3>
          <pre className="bg-muted p-2 rounded text-sm overflow-auto text-foreground">
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  )
}
