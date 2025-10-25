import { Button } from "@/components/ui/button"
import { useNavigate } from "react-router-dom"
import { AlertTriangle } from "lucide-react"

const NotFound = () => {
  const navigate = useNavigate()

  return (
    <div className="h-screen w-full flex items-center justify-center bg-background px-4">
      <div className="text-center max-w-md space-y-6">
        <div className="flex justify-center">
          <AlertTriangle className="w-16 h-16 text-cyellow" />
        </div>
        <h1 className="text-4xl font-bold text-foreground">404 - Not Found</h1>
        <p className="text-muted-foreground text-sm">
          The page you're looking for doesn’t exist or has been moved.
        </p>
        <Button onClick={() => navigate(-1)} className="mt-4">
          Go back
        </Button>
      </div>
    </div>
  )
}

export default NotFound
