import { useCallback, useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { routes } from "../../constants/routes";

// Types - Single Responsibility Principle
type OAuthStatus = "processing" | "success" | "error";

interface OAuthParams {
    token: string | null;
    refreshToken: string | null;
    oauthSuccess: string | null;
    error: string | null;
}

interface OAuthResult {
    status: OAuthStatus;
    errorMessage?: string;
}

// Constants - DRY Principle
const OAUTH_SUCCESS_VALUE = "true";
const SUCCESS_REDIRECT_DELAY = 1000;
const ERROR_MESSAGES = {
    OAUTH_FAILED: "OAuth authentication failed",
    MISSING_PARAMS: "Invalid OAuth callback - missing required parameters",
    PROCESSING_ERROR: "Failed to process OAuth authentication",
} as const;

// Custom hooks - Separation of Concerns
const useOAuthParams = (): OAuthParams => {
    const location = useLocation();

    return useMemo(() => {
        const urlParams = new URLSearchParams(location.search);
        return {
            token: urlParams.get("token"),
            refreshToken: urlParams.get("refreshToken"),
            oauthSuccess: urlParams.get("oauth_success"),
            error: urlParams.get("error"),
        };
    }, [location.search]);
};

const useUrlCleanup = () => {
    return useCallback(() => {
        const newUrl = window.location.pathname;
        window.history.replaceState({}, document.title, newUrl);
    }, []);
};

// Business Logic - Single Responsibility
const processOAuthCallback = (params: OAuthParams): OAuthResult => {
    const { token, refreshToken, oauthSuccess, error } = params;

    // Handle OAuth errors first
    if (error) {
        return {
            status: "error",
            errorMessage: `${ERROR_MESSAGES.OAUTH_FAILED}: ${error}`,
        };
    }

    // Handle successful OAuth with tokens
    if (oauthSuccess === OAUTH_SUCCESS_VALUE && token && refreshToken) {
        return { status: "success" };
    }

    // Handle missing or invalid parameters
    return {
        status: "error",
        errorMessage: ERROR_MESSAGES.MISSING_PARAMS,
    };
};

// UI Components - DRY Principle
const StatusContainer: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => (
    <div className="min-h-screen w-full flex items-center justify-center bg-(--color-background) p-4">
        <div className="max-w-md w-full space-y-6 p-8 bg-(--color-surface) rounded-xl border border-(--color-border) shadow-2xl backdrop-blur-sm">
            <div className="text-center">{children}</div>
        </div>
    </div>
);

const StatusIcon: React.FC<{
    type: "loading" | "success" | "error";
    className?: string;
}> = ({ type, className = "" }) => {
    const iconProps = {
        loading: {
            className: `animate-spin rounded-full h-16 w-16 border-4 border-[var(--color-border)] border-t-[var(--color-accent)] mx-auto ${className}`,
            children: null,
        },
        success: {
            className: `mx-auto h-16 w-16 text-[var(--color-success)] ${className}`,
            children: (
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                </svg>
            ),
        },
        error: {
            className: `mx-auto h-16 w-16 text-[var(--color-error)] ${className}`,
            children: (
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
                    />
                </svg>
            ),
        },
    };

    const { className: iconClassName, children } = iconProps[type];

    return <div className={iconClassName}>{children}</div>;
};

const StatusText: React.FC<{
    title: string;
    subtitle?: string;
}> = ({ title, subtitle }) => (
    <>
        <h2 className="mt-6 text-3xl font-extrabold text-(--color-text-primary)">
            {title}
        </h2>
        {subtitle && (
            <p className="mt-3 text-sm text-(--color-text-secondary) leading-relaxed">
                {subtitle}
            </p>
        )}
    </>
);

const ActionButton: React.FC<{
    onClick: () => void;
    children: React.ReactNode;
}> = ({ onClick, children }) => (
    <button
        onClick={onClick}
        className="mt-6 w-full flex justify-center py-3 px-6 border border-transparent rounded-lg shadow-sm text-sm font-medium text-(--color-button-text) bg-(--color-button-bg) hover:bg-(--color-button-hover) focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-(--color-accent) transition-colors duration-200"
    >
        {children}
    </button>
);

// Status Renderers - Open/Closed Principle
const ProcessingView: React.FC = () => (
    <StatusContainer>
        <StatusIcon type="loading" />
        <StatusText
            title="Processing Login..."
            subtitle="Please wait while we complete your authentication"
        />
    </StatusContainer>
);

const SuccessView: React.FC = () => (
    <StatusContainer>
        <div className="animate-pulse">
            <StatusIcon type="success" className="animate-bounce" />
        </div>
        <StatusText
            title="Login Successful!"
            subtitle="🎉 Welcome back! Redirecting you to recipes..."
        />
        <div className="mt-4 flex justify-center">
            <div className="flex space-x-1">
                <div
                    className="w-2 h-2 bg-(--color-accent) rounded-full animate-bounce"
                    style={{ animationDelay: "0ms" }}
                ></div>
                <div
                    className="w-2 h-2 bg-(--color-accent) rounded-full animate-bounce"
                    style={{ animationDelay: "150ms" }}
                ></div>
                <div
                    className="w-2 h-2 bg-(--color-accent) rounded-full animate-bounce"
                    style={{ animationDelay: "300ms" }}
                ></div>
            </div>
        </div>
    </StatusContainer>
);

const ErrorView: React.FC<{
    errorMessage: string;
    onRetry: () => void;
}> = ({ errorMessage, onRetry }) => (
    <StatusContainer>
        <StatusIcon type="error" />
        <StatusText title="Authentication Failed" subtitle={errorMessage} />
        <ActionButton onClick={onRetry}>Back to Login</ActionButton>
    </StatusContainer>
);

// Main Component - Interface Segregation Principle
export const OAuthProcessor: React.FC = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const oauthParams = useOAuthParams();
    const cleanupUrl = useUrlCleanup();

    const handleRetryLogin = useCallback(() => {
        navigate(routes.login.url);
    }, [navigate]);

    const handleSuccessfulAuth = useCallback(
        async (token: string, refreshToken: string) => {
            try {
                login({ token, refreshToken });
                cleanupUrl();

                setTimeout(() => {
                    navigate(routes.recipes.url);
                }, SUCCESS_REDIRECT_DELAY);

                return { status: "success" as const };
            } catch {
                return {
                    status: "error" as const,
                    errorMessage: ERROR_MESSAGES.PROCESSING_ERROR,
                };
            }
        },
        [login, navigate, cleanupUrl],
    );

    // Main processing effect - Dependency Inversion Principle
    useEffect(() => {
        const processCallback = async () => {
            const result = processOAuthCallback(oauthParams);

            if (
                result.status === "success" &&
                oauthParams.token &&
                oauthParams.refreshToken
            ) {
                return handleSuccessfulAuth(
                    oauthParams.token,
                    oauthParams.refreshToken,
                );
            }

            return result;
        };

        processCallback();
    }, [oauthParams, handleSuccessfulAuth]);

    // Render based on current state - Strategy Pattern
    const result = processOAuthCallback(oauthParams);

    switch (result.status) {
        case "processing":
            return <ProcessingView />;

        case "success":
            return <SuccessView />;

        case "error":
            return (
                <ErrorView
                    errorMessage={
                        result.errorMessage || ERROR_MESSAGES.PROCESSING_ERROR
                    }
                    onRetry={handleRetryLogin}
                />
            );

        default: {
            // Exhaustive check - ensures type safety
            const _exhaustive: never = result.status;
            return _exhaustive;
        }
    }
};
