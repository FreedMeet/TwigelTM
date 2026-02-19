import React, {useState, useRef, useCallback} from 'react';
import {Upload, X, Image as ImageIcon, File, Trash2, Eye} from 'lucide-react';
import type {Attachment} from "../types/attachment.ts";

interface ImageUploadProps {
    attachments: Attachment[];
    onAttachmentsChange: (attachments: Attachment[]) => void;
    maxFiles?: number;
    maxFileSize?: number;
    acceptedTypes?: string[];
}

const ImageUpload: React.FC<ImageUploadProps> = ({
                                                     attachments,
                                                     onAttachmentsChange,
                                                     maxFiles = 10,
                                                     maxFileSize = 10 * 1024 * 1024, // 10MB
                                                     acceptedTypes = ['image/*', '.pdf', '.doc', '.docx', '.txt']
                                                 }) => {
    const [isDragOver, setIsDragOver] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [previewImage, setPreviewImage] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Обработка загрузки файлов
    const handleFileUpload = useCallback(async (files: FileList) => {
        if (attachments.length >= maxFiles) {
            alert(`Максимальное количество файлов: ${maxFiles}`);
            return;
        }

        setIsUploading(true);

        try {
            const newAttachments: Attachment[] = [];

            for (let i = 0; i < files.length; i++) {
                const file = files[i];

                // Проверка размера файла
                if (file.size > maxFileSize) {
                    alert(`Файл ${file.name} слишком большой. Максимальный размер: ${formatFileSize(maxFileSize)}`);
                    continue;
                }

                // Проверка типа файла
                const isValidType = acceptedTypes.some(type => {
                    if (type.endsWith('/*')) {
                        return file.type.startsWith(type.slice(0, -1));
                    }
                    return file.name.toLowerCase().endsWith(type.toLowerCase());
                });

                if (!isValidType) {
                    alert(`Неподдерживаемый тип файла: ${file.name}`);
                    continue;
                }

                // Создаем URL для предварительного просмотра
                const fileUrl = URL.createObjectURL(file);

                const attachment = {
                    id: Date.now() + i,
                    name: file.name,
                    url: fileUrl,
                    type: file.type,
                    size: file.size,
                    uploadedAt: new Date(),
                    uploadedBy: '1' // ID текущего пользователя
                };

                newAttachments.push(attachment);
            }

            if (newAttachments.length > 0) {
                onAttachmentsChange([...attachments, ...newAttachments]);
            }
        } catch (error) {
            console.error('Error uploading files:', error);
            alert('Ошибка при загрузке файлов');
        } finally {
            setIsUploading(false);
        }
    }, [attachments, maxFiles, maxFileSize, acceptedTypes, onAttachmentsChange]);

    // Обработка выбора файлов через input
    const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (files) {
            handleFileUpload(files);
        }
    };

    // Drag & Drop обработчики
    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);

        const files = e.dataTransfer.files;
        if (files) {
            handleFileUpload(files);
        }
    }, [handleFileUpload]);

    // Удаление вложения
    const removeAttachment = (attachmentId: number) => {
        const attachment = attachments.find(a => a.id === attachmentId);
        if (attachment && attachment.url.startsWith('blob:')) {
            URL.revokeObjectURL(attachment.url);
        }
        onAttachmentsChange(attachments.filter(a => a.id !== attachmentId));
    };

    // Предварительный просмотр изображения
    const showImagePreview = (url: string) => {
        setPreviewImage(url);
    };

    // Закрытие предварительного просмотра
    const closeImagePreview = () => {
        setPreviewImage(null);
    };

    // Форматирование размера файла
    const formatFileSize = (bytes: number) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    // Получение иконки типа файла
    const getFileIcon = (type: string) => {
        if (type.startsWith('image/')) return <ImageIcon size={16}/>;
        return <File size={16}/>;
    };

    // Проверка, является ли файл изображением
    const isImage = (type: string) => {
        return type.startsWith('image/');
    };

    return (
        <div className="twg-image-upload">
            {/* Drag & Drop зона */}
            <div
                className={`twg-upload-zone ${isDragOver ? 'twg-upload-zone-dragover' : ''}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
            >
                <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    onChange={handleFileSelect}
                    className="twg-upload-input"
                    accept={acceptedTypes.join(',')}
                />

                <div className="twg-upload-content">
                    <Upload size={24} className="twg-upload-icon"/>
                    <p className="twg-upload-text">
                        {isDragOver ? 'Drop your files here' : 'Drag files here or click to select'}
                    </p>
                    <p className="twg-upload-hint">
                        Supported formats: images, PDF, documents
                    </p>
                    {isUploading && (
                        <div className="twg-upload-loading">
                            <div className="twg-spinner"></div>
                            <span>Download...</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Список загруженных файлов */}
            {attachments.length > 0 && (
                <div className="twg-attachments-grid">
                    {attachments.map(attachment => (
                        <div key={attachment.id} className="twg-attachment-card">
                            {/* Предварительный просмотр изображения */}
                            {isImage(attachment.type) ? (
                                <div className="twg-attachment-image">
                                    <img
                                        src={attachment.url}
                                        alt={attachment.name}
                                        onClick={() => showImagePreview(attachment.url)}
                                    />
                                    <div className="twg-attachment-overlay">
                                        <button
                                            className="twg-btn twg-btn-ghost twg-btn-sm"
                                            onClick={() => showImagePreview(attachment.url)}
                                        >
                                            <Eye size={14}/>
                                        </button>
                                        <button
                                            className="twg-btn twg-btn-ghost twg-btn-sm"
                                            onClick={() => removeAttachment(attachment.id)}
                                        >
                                            <Trash2 size={14}/>
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="twg-attachment-file">
                                    <div className="twg-attachment-icon">
                                        {getFileIcon(attachment.type)}
                                    </div>
                                    <div className="twg-attachment-info">
                                        <span className="twg-attachment-name">{attachment.name}</span>
                                        <span
                                            className="twg-attachment-size">{formatFileSize(attachment.size)}</span>
                                    </div>
                                    <button
                                        className="twg-btn twg-btn-ghost twg-btn-sm"
                                        onClick={() => removeAttachment(attachment.id)}
                                    >
                                        <Trash2 size={14}/>
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {/* Модальное окно предварительного просмотра изображения */}
            {previewImage && (
                <div className="twg-image-preview-modal" onClick={closeImagePreview}>
                    <div className="twg-image-preview-content" onClick={e => e.stopPropagation()}>
                        <button className="twg-image-preview-close" onClick={closeImagePreview}>
                            <X size={24}/>
                        </button>
                        <img src={previewImage} alt="Preview"/>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ImageUpload;