import React from "react";
import { Link } from "react-router-dom";

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            hasError: false,
            error: null,
            errorInfo: null,
        };
    }

    // when error come react automatically call this fun , then it return hasError:true 
    static getDerivedStateFromError(error) {
        return {
            hasError: true,
            error,
        };
    }

    // getDerivedStateFromError after this react all this function componentDidCatch
    componentDidCatch(error, errorInfo) {
        console.error("React Error Boundary");
        console.error(error);
        console.error(errorInfo);

        this.setState({
            errorInfo,
        });

        // Future:
        // Send error to Sentry / LogRocket / Backend
    }

    handleTryAgain = () => {
        this.setState({
            hasError: false,
            error: null,
            errorInfo: null,
        });
    };

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-gradient-to-br from-green-50 to-white flex items-center justify-center px-6">
                    <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-10">
                        <div className="text-center">
                            <div className="text-6xl">
                                ⚠️
                            </div>

                            <h1 className="text-3xl font-bold mt-5 text-gray-800">
                                Oops! Something went wrong.
                            </h1>

                            <p className="mt-3 text-gray-600">
                                An unexpected error occurred while rendering this page.
                            </p>

                            <div className="mt-8 flex justify-center gap-4">

                                <button
                                    onClick={this.handleTryAgain}
                                    className="px-6 py-3 rounded-lg bg-green-600 text-white hover:bg-green-700 transition"
                                >
                                    Try Again
                                </button>

                                <button
                                    onClick={() => {
                                        window.location.href = "/";
                                    }}
                                    className="px-6 py-3 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
                                >
                                    Go Home
                                </button>

                            </div>

                        </div>

                        this run when we run command: npm run dev . developement set so we can see the error which error is coming 
                        {import.meta.env.DEV && (
                            <div className="mt-10">

                                <h2 className="font-semibold text-red-600 mb-3">
                                    Development Error
                                </h2>

                                <pre className="bg-gray-100 p-4 rounded-lg overflow-auto text-sm whitespace-pre-wrap">
                                    {this.state.error?.toString()}
                                </pre>

                                <pre className="bg-black text-green-400 mt-4 p-4 rounded-lg overflow-auto text-xs whitespace-pre-wrap">
                                    {this.state.errorInfo?.componentStack}
                                </pre>

                            </div>
                        )}

                    </div>

                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;