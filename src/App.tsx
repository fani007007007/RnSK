/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

const RSS_APP_SRC = '/assets/aistudio/RSnSk_bbf6c08d.html';

export default function App() {
  return (
    <main className="h-dvh w-screen overflow-hidden bg-[#05030e]">
      <iframe
        src={RSS_APP_SRC}
        title="Research & Study Skills Complete Masterclass (Topics 1–5 + Final Exam Practice) | Created by Fani"
        className="block h-full w-full border-0"
        allow="fullscreen; autoplay"
      />
    </main>
  );
}
