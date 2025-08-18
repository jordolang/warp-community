import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="container px-6 py-8 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight">About Warp Community</h1>
          <p className="mt-4 text-xl text-muted-foreground">
            Building the future of terminal productivity, together.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                We believe that powerful terminal tools should be accessible to everyone. 
                Our mission is to create a collaborative platform where developers can share 
                and discover Warp Drive objects that enhance productivity and streamline workflows.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Community Driven</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                This platform is built by developers, for developers. Every workflow, prompt, 
                and notebook is contributed by community members who want to help others 
                work more efficiently in the terminal.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Open Source</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Warp Community is open source and welcomes contributions from everyone. 
                Whether you're sharing a workflow or improving the platform itself, 
                your contributions make a difference.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Get Involved</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Join our growing community and help shape the future of terminal productivity.
              </p>
              <div className="flex gap-2">
                <Button asChild size="sm">
                  <Link href="/submit">Contribute</Link>
                </Button>
                <Button variant="outline" asChild size="sm">
                  <Link href="https://discord.com/invite/warpdotdev" target="_blank" rel="noopener noreferrer">
                    Join Discord
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            This project is not officially affiliated with Warp but is built with ❤️ by the community.
          </p>
        </div>
      </div>
    </div>
  )
}
