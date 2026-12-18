/* smoke-test seed — headless/test use ONLY.
   Guarded: does nothing unless the URL says ?smokeseed, so a human stumbling
   onto /smoke.html can never wipe real progress. */
const LOCAL = ["localhost", "127.0.0.1", "0.0.0.0", ""].includes(location.hostname) ||
  /^(10|127)\./.test(location.hostname) || /^192\.168\./.test(location.hostname);

if (location.search.includes("smokeseed") &&
    (LOCAL || confirm("This ERASES all QiaQia progress on this device. Continue?"))) {
  localStorage.clear();
  localStorage.setItem("qq_profiles_v1", JSON.stringify({ names: ["Rachel", "jzn"], active: "jzn" }));
  localStorage.setItem("qq_state_v1::jzn", JSON.stringify({ name: "jzn", fullAccess: true, hsk2Open: true }));
} else {
  document.body.innerHTML = "<h2 style='padding:40px;text-align:center'>smoke test page — add ?smokeseed to run (wipes local progress!)</h2>";
  throw new Error("smoke seed not requested");
}
