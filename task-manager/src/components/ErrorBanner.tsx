import {AlertCircle} from "lucide-react";
import type {FC} from 'react'

const ErrorBanner: FC<{ message: string | null }> = ({message}) => {
    return (
        <div className="twg-error-banner">
            <AlertCircle className="twg-error-banner__icon"/>
            <span className="twg-error-banner__text">{message}</span>
        </div>
    );
}

export default ErrorBanner
