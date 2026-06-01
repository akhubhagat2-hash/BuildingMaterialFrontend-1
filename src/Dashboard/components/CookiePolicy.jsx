import React from "react";

const cookieCategories = [
  {
    title: "Necessary Cookies",
    description:
      "Necessary cookies are essential for the website to function properly and cannot be disabled.",
    cookies: [
      {
        name: "workmentor_session",
        provider: "Works Mentor",
        purpose:
          "Maintains secure user sessions and login authentication.",
        duration: "Session",
        type: "HTTP Cookie",
      },
      {
        name: "cookie_consent",
        provider: "Works Mentor",
        purpose:
          "Stores user cookie preferences and consent settings.",
        duration: "1 Year",
        type: "HTTP Cookie",
      },
      {
        name: "csrf_token",
        provider: "Works Mentor",
        purpose:
          "Protects website forms and user data against security attacks.",
        duration: "Session",
        type: "HTTP Cookie",
      },
    ],
  },
  {
    title: "Analytics Cookies",
    description:
      "Analytics cookies help us understand how visitors use our website and improve performance.",
    cookies: [
      {
        name: "_ga",
        provider: "Google Analytics",
        purpose:
          "Used to distinguish users and generate website usage statistics.",
        duration: "2 Years",
        type: "HTTP Cookie",
      },
      {
        name: "_gid",
        provider: "Google Analytics",
        purpose:
          "Tracks visitor behavior and page performance analytics.",
        duration: "24 Hours",
        type: "HTTP Cookie",
      },
    ],
  },
  {
    title: "Preference Cookies",
    description:
      "Preference cookies allow the website to remember your settings and preferences.",
    cookies: [
      {
        name: "user_preferences",
        provider: "Works Mentor",
        purpose:
          "Stores language, theme, and user customization preferences.",
        duration: "6 Months",
        type: "Local Storage",
      },
    ],
  },
  {
    title: "Marketing Cookies",
    description:
      "Marketing cookies help deliver relevant advertisements and promotional content.",
    cookies: [
      {
        name: "marketing_cookie",
        provider: "Works Mentor",
        purpose:
          "Used to personalize advertisements and marketing campaigns.",
        duration: "6 Months",
        type: "HTTP Cookie",
      },
    ],
  },
];

export default function CookiePolicy() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 text-gray-800">

      {/* Header */}
      <div className="mb-14">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Cookie Policy
        </h1>

        <div className="w-75 h-1 bg-blue-600 rounded-full mt-3"></div>

        <p className="text-gray-500 mt-5 text-lg">
          Last Updated: May 2026
        </p>
      </div>

      {/* Intro */}
      <div className="space-y-12 leading-8">

        <section>
          <p className="text-lg text-gray-700 text-justify">
            At Works Mentor, we use cookies and similar technologies to
            improve your browsing experience, enhance website security,
            analyze website traffic, and personalize content. This Cookie
            Policy explains what cookies are, how we use them, and your
            choices regarding cookie settings.
          </p>
        </section>

        {/* What Are Cookies */}
        <section>
          <h2 className="text-2xl font-bold text-black mb-5">
            What Are Cookies?
          </h2>

          <p className="text-gray-700 text-justify">
            Cookies are small text files stored on your device when you
            visit a website. They help websites remember user actions,
            preferences, login sessions, and improve overall performance.
          </p>

          <ul className="list-disc pl-6 mt-5 space-y-2 text-gray-700">
            <li>Maintain secure login sessions</li>
            <li>Remember your preferences and settings</li>
            <li>Analyze website traffic and performance</li>
            <li>Improve website functionality and security</li>
            <li>Provide personalized content and advertisements</li>
          </ul>
        </section>

        {/* Cookie Categories */}
        {cookieCategories.map((category, index) => (
          <section
            key={index}
            className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm"
          >

            {/* Card Header */}
            <div className="bg-gray-50 border-b p-6">
              <h2 className="text-2xl font-bold text-black mb-2">
                {category.title}
              </h2>

              <p className="text-gray-600">
                {category.description}
              </p>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="text-left p-4 font-semibold">
                      Name
                    </th>

                    <th className="text-left p-4 font-semibold">
                      Provider
                    </th>

                    <th className="text-left p-4 font-semibold">
                      Purpose
                    </th>

                    <th className="text-left p-4 font-semibold">
                      Duration
                    </th>

                    <th className="text-left p-4 font-semibold">
                      Type
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {category.cookies.map((cookie, i) => (
                    <tr
                      key={i}
                      className="border-t hover:bg-gray-50 transition"
                    >
                      <td className="p-4 font-medium whitespace-nowrap">
                        {cookie.name}
                      </td>

                      <td className="p-4 whitespace-nowrap">
                        {cookie.provider}
                      </td>

                      <td className="p-4 min-w-[260px]">
                        {cookie.purpose}
                      </td>

                      <td className="p-4 whitespace-nowrap">
                        {cookie.duration}
                      </td>

                      <td className="p-4 whitespace-nowrap">
                        {cookie.type}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}

        {/* Managing Cookies */}
        <section>
          <h2 className="text-2xl font-bold text-black mb-5">
            Managing Cookies
          </h2>

          <p className="text-gray-700 text-justify">
            Most web browsers allow you to control cookies through browser
            settings. You can choose to disable or delete cookies at any
            time. However, disabling certain cookies may affect the
            functionality and performance of the website.
          </p>
        </section>

        {/* Third Party Services */}
        <section>
          <h2 className="text-2xl font-bold text-black mb-5">
            Third-Party Services
          </h2>

          <p className="text-gray-700 text-justify">
            Works Mentor may use trusted third-party services such as
            analytics providers, payment gateways, and marketing tools.
            These third parties may also place cookies on your device in
            accordance with their own privacy policies.
          </p>
        </section>

        {/* Updates */}
        <section>
          <h2 className="text-2xl font-bold text-black mb-5">
            Updates to This Policy
          </h2>

          <p className="text-gray-700 text-justify">
            We may update this Cookie Policy from time to time to reflect
            changes in technology, legal requirements, or our services.
            Updated versions will be published on this page.
          </p>
        </section>

        {/* Contact */}
        <section className="bg-gray-100 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-black mb-5">
            Contact Us
          </h2>

          <div className="space-y-3 text-gray-700">
            <p>
              <strong>Email:</strong> info@worksmentor.com
            </p>

            <p>
              <strong>Phone:</strong> +91 xxxxxxxxxx
            </p>

            <p>
              <strong>Address:</strong> Raipur Satwari Road Near Tawi
              Fourth Bridge Lower Belicharana, Jammu, J&amp;K UT,
              180003, India
            </p>
          </div>
        </section>

        {/* Footer */}
        <div className="border-t pt-8">
          <p className="text-sm text-gray-500">
            © 2026 Works Mentor. All rights reserved.
          </p>
        </div>

      </div>
    </section>
  );
}