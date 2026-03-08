import React, { type FC, useState } from "react";

import { useTeamspacesStore } from "../../../stores/teamspacesStore.ts";
import { useDocsStore } from "../../../stores/docsStore.ts";

import { EditableField } from "../../../components/FieldWrapper.tsx";
import MDEditor from "@uiw/react-md-editor";

import {
    calcReadingTime,
    countWords,
    getDocStatusConfig,
    getDocTypeConfig
} from "../../../utils/utilities.tsx";

import type { DocStatus, DocType } from "../../../types/enums.ts";
import type { CreateDocDto } from "../../../api/docs.ts";
import type { Doc } from "../../../types/doc";
import type { Theme } from "../../../contexts/Theme/theme.utils.ts";

interface DocNewFormProps {
    onClose?: () => void;
    onSuccess?: (doc: Doc) => void;
    theme: Theme
}

export const DocNewForm: FC<DocNewFormProps> = ({ onClose, onSuccess, theme }) => {
    const TYPE_OPTIONS: DocType[] = ["page", "document", "note"];
    const STATUS_OPTIONS: DocStatus[] = ["draft", "published", "archived"];

    const { currentTeamspaceId } = useTeamspacesStore();
    const { createDoc, loading } = useDocsStore();

    const [formData, setFormData] = useState({
        title: "",
        content: "",
        type: "document" as DocType,
        status: "draft" as DocStatus,
        category: ""
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!currentTeamspaceId) return;

        const wordCount = countWords(formData.content);
        const readTime = Math.max(1, Math.ceil(calcReadingTime(wordCount)));

        const dto: CreateDocDto = {
            title: formData.title,
            content: formData.content,
            type: formData.type,
            status: formData.status,
            category: formData.category || undefined,
            wordCount,
            readTime
        };

        const created = await createDoc(currentTeamspaceId, dto);

        if (created) {
            onSuccess?.(created);
            onClose();
        }
    };

    return (
        <div className="twg-doc-form">
            <form id="doc-new-form" onSubmit={handleSubmit}>
                <div className="twg-form-section">

                    <EditableField label="Title *" icon="text">
                        <input
                            type="text"
                            value={formData.title}
                            onChange={(e) =>
                                setFormData(d => ({ ...d, title: e.target.value }))
                            }
                            className="twg-form-input"
                            required
                        />
                    </EditableField>

                    <div className="twg-form-row twg-gap-4">

                        <EditableField label="Status" icon="activity">
                            <select
                                value={formData.status}
                                className={`twg-form-select ${getDocStatusConfig(formData.status).color}`}
                                onChange={(e) =>
                                    setFormData(d => ({
                                        ...d,
                                        status: e.target.value as DocStatus
                                    }))
                                }
                            >
                                {STATUS_OPTIONS.map(s => (
                                    <option key={s} value={s}>
                                        {getDocStatusConfig(s).label}
                                    </option>
                                ))}
                            </select>
                        </EditableField>

                        <EditableField label="Type" icon="file-type">
                            <select
                                value={formData.type}
                                className={`twg-form-select ${getDocTypeConfig(formData.type).color}`}
                                onChange={(e) =>
                                    setFormData(d => ({
                                        ...d,
                                        type: e.target.value as DocType
                                    }))
                                }
                            >
                                {TYPE_OPTIONS.map(t => (
                                    <option key={t} value={t}>
                                        {getDocTypeConfig(t).label}
                                    </option>
                                ))}
                            </select>
                        </EditableField>

                    </div>

                    <EditableField label="Category" icon="tag">
                        <input
                            type="text"
                            value={formData.category}
                            onChange={(e) =>
                                setFormData(d => ({ ...d, category: e.target.value }))
                            }
                            className="twg-form-input"
                        />
                    </EditableField>

                    <EditableField label="Content *" icon="file-text">
                        <div
                            className="twg-doc-viewer-body"
                            data-color-mode={theme}
                        >
                            <MDEditor
                                value={formData.content}
                                onChange={(val) =>
                                    setFormData(d => ({
                                        ...d,
                                        content: val || ""
                                    }))
                                }
                                preview="edit"
                                height="100%"
                                className="twg-editor"
                            />
                        </div>
                    </EditableField>

                </div>

                <div className="twg-modal-actions">

                    <button
                        type="button"
                        className="twg-btn twg-btn-secondary"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        form="doc-new-form"
                        className="twg-btn twg-btn-primary"
                        disabled={loading}
                    >
                        {loading ? "Creating..." : "Create document"}
                    </button>

                </div>
            </form>
        </div>
    );
};
