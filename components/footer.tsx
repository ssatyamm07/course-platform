"use client"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t bg-muted mt-16">
      <div className="container mx-auto px-4 py-12 grid gap-8 md:grid-cols-4">
        <div>
          <h4 className="font-serif text-lg font-semibold mb-3">LearnPro</h4>
          <p className="text-sm text-muted-foreground">
            Expert-led courses for working professionals. Learn faster, go further.
          </p>
        </div>
        <div>
          <h5 className="font-medium mb-3">Product</h5>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/courses" className="hover:text-foreground">
                All Courses
              </Link>
            </li>
            <li>
              <Link href="/expert-led-courses" className="hover:text-foreground">
                Expert-led
              </Link>
            </li>
            <li>
              <Link href="/professional-community" className="hover:text-foreground">
                Community
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h5 className="font-medium mb-3">Company</h5>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/about" className="hover:text-foreground">
                About
              </Link>
            </li>
            <li>
              <Link href="/careers" className="hover:text-foreground">
                Careers
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-foreground">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h5 className="font-medium mb-3">Resources</h5>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/help" className="hover:text-foreground">
                Help Center
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-foreground">
                Terms
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-foreground">
                Privacy
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="container mx-auto px-4 py-4 text-xs text-muted-foreground flex items-center justify-between">
          <span>© {new Date().getFullYear()} LearnPro, Inc. All rights reserved.</span>
          <span>Made with care for professionals.</span>
        </div>
      </div>
    </footer>
  )
}
