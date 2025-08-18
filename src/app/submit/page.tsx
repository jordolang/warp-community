import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function SubmitPage() {
  return (
    <div className="container px-6 py-8 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight">Submit Your Work</h1>
          <p className="mt-4 text-xl text-muted-foreground">
            Share your Warp Drive objects with the community
          </p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Coming Soon</CardTitle>
            <CardDescription>
              The submission form is currently under development. For now, you can contribute through our GitHub repository.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Button asChild>
                <Link href="https://github.com/warpdotdev" target="_blank" rel="noopener noreferrer">
                  Contribute on GitHub
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/docs/contributing">
                  Contribution Guidelines
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">🤖 AI Prompts</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Share your favorite AI prompts for code generation, debugging, and development tasks.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">⚙️ Workflows</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Contribute command sequences and scripts that automate common tasks.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">📓 Notebooks</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Create interactive guides with runnable code blocks and documentation.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">📁 Folders</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Organize related objects into collections for easy discovery.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
