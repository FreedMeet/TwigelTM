import {useRef, useState} from "react";
import {Loader2, Upload} from "lucide-react";

interface DropZoneProps {
    onFiles: (files: File[]) => void
    uploading: boolean
    multiple?: boolean
}

export const DropZone = ({onFiles, uploading, multiple = true}: DropZoneProps) => {
    const inputRef = useRef<HTMLInputElement>(null)
    const [dragging, setDragging] = useState(false)

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        setDragging(false)
        const files = Array.from(e.dataTransfer.files)
        if (files.length) onFiles(files)
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files ?? [])
        if (files.length) onFiles(files)
        e.target.value = ''
    }

    return (
        <div
            className={`twg-attachment-dropzone${dragging ? ' twg-attachment-dropzone--active' : ''}`}
            onDragOver={(e) => {
                e.preventDefault();
                setDragging(true)
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() => !uploading && inputRef.current?.click()}
        >
            <input
                ref={inputRef}
                type="file"
                multiple={multiple}
                style={{display: 'none'}}
                onChange={handleChange}
            />
            <span className="twg-attachment-dropzone-icon">
                {uploading
                    ? <Loader2 size={16} style={{animation: 'twg-spin 0.8s linear infinite'}}/>
                    : <Upload size={16}/>}
            </span>
            <span className="twg-attachment-dropzone-text">
                {uploading
                    ? 'Loading...'
                    : dragging
                        ? 'Release the files'
                        : 'Drag and drop files or click to select'}
            </span>
        </div>
    )
}