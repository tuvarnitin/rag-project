import { useEffect, useRef, useState } from 'react'
import SelectFileModal from './SelectFileModal'
import Button from '../common/Button'
import Input from '../common/Input'
import { BsSend } from 'react-icons/bs'
import FilePreviewer from './FilePreviewer'
import { Api } from '../../Api'
import { GoPlus } from "react-icons/go";

const PromptBox = ({ setMessages, setIsLoading, isLoading }) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [file, setFile] = useState(null)
    const input = useRef(null)

    const handleChange = (e) => {
        const selectedFile = e.target.files?.[0]
        if (!selectedFile) return
        setFile(selectedFile)
        input.current?.focus()
    }

    const handleSend = async (e) => {
        e.preventDefault()

        
        const text = input.current?.value?.trim()
        
        if (!text && !file) return
        
        // Add user message immediately (chat UX)
        setMessages(prev => [
            ...prev,
            {
                role: 'user',
                content: {
                    message: text || '',
                    file: file || null
                }
            }
        ])
        window.scrollTo({
            top: document.body.scrollHeight -50,
            behavior: "smooth"
        });

        setIsLoading(true)

        try {
            const formData = new FormData()

            if (file) {
                formData.append("file", file)
            }

            const storedFilepath = sessionStorage.getItem("filepath")
            if (storedFilepath) {
                formData.append("filepath", storedFilepath)
            }

            if (text) {
                formData.append("query", text)
            }

            const token = localStorage.getItem("token")


            // Clear input only after success
            if (input.current) {
                input.current.value = ''
            }

            const response = await Api.post("/query", formData, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            if (!response.data.success) {

                throw new Error(response.data.message.content.message)
            }

            // Append assistant message correctly
            setMessages(prev => [
                ...prev,
                response.data.message
            ])

            window.scrollTo({
                top: document.body.scrollHeight - 50,
                behavior: "smooth"
            });

            if (response.data.message?.filepath) {
                sessionStorage.setItem(
                    "filepath",
                    response.data.message.filepath
                )
            }
            setFile(null)

        } catch (error) {
            // Optional: show error message in chat
            setMessages(prev => [
                ...prev,
                {
                    role: "assistant",
                    content: {
                        message: error.message,
                        file: null
                    }
                }
            ])
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        setIsModalOpen(false)
        input.current?.focus()
    }, [file])

    return (
        <div className="fixed bottom-0 w-full left-0 flex justify-center px-4 py-2 z-2 bg-background">
            <div className={`w-full max-w-2xl flex justify-between bg-background shadow-sm shadow-zinc-800 border border-foreground/10 ${!file ? "rounded-full" : "rounded-xl"} px-1 py-1.5`}>
                <form
                    encType='multipart/form-data'
                    onSubmit={handleSend}
                    className='w-full flex flex-col relative justify-center px-1'
                >

                    {isModalOpen &&
                        <SelectFileModal handleChange={handleChange} />
                    }

                    <div className='w-full flex gap-2 relative justify-between'>
                        <Button
                            isLoading={isLoading}
                            type="button"
                            onClick={() => setIsModalOpen(prev => !prev)}
                        >
                            <GoPlus size={26} className={`${isModalOpen ? "rotate-45" : "rotate-0"} transition-all ease-in-out`} />
                        </Button>

                        <Input input={input} />

                        <Button
                            isLoading={isLoading}
                            type="submit"
                        >
                            <BsSend size={18} />
                        </Button>
                    </div>

                    {file &&
                        <FilePreviewer file={file} setFile={setFile} />
                    }
                </form>
            </div>
        </div>
    )
}

export default PromptBox