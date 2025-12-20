import { nanoid } from "nanoid"
import { useEffect, useState } from "react"

export const useUsername=()=>{
    const [username,setUsername]=useState("")
    const ANIMALS = ["wolf", "hawk", "bear", "shark"]
const STORAGE_KEY = "chat_username"
const genrateUsername = () => {
  const word = ANIMALS[Math.floor(Math.random() * ANIMALS.length)]
  return `anonymous-${word}-${nanoid(5)}`
}
useEffect(() => {
    const main = () => {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        setUsername(stored)
        return
      }
      const genrated = genrateUsername()
      localStorage.setItem(STORAGE_KEY, genrated)
      setUsername(genrated)
    }
    main()
  }, [])

  return {username}
}