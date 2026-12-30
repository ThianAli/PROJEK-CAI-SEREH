(function () {
  function buatRunner(onOk, onErr) {
    return new Proxy({}, {
      get(_, prop) {
        if (prop === "withSuccessHandler") return (fn) => buatRunner(fn, onErr);
        if (prop === "withFailureHandler") return (fn) => buatRunner(onOk, fn);
        return function (...args) {
          // Khusus fitur Cetak QR di admin: langsung gunakan alamat website Vercel
          if (prop === "getUrlPembeli") {
            if (onOk) setTimeout(() => onOk(window.location.origin), 0);
            return;
          }
          fetch("/api/gas", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ fn: prop, args: args })
          })
            .then((r) => {
              if (!r.ok) throw new Error("HTTP " + r.status);
              return r.json();
            })
            .then((res) => {
              if (res && res.__err) throw new Error(res.__err);
              if (onOk) onOk(res.data);
            })
            .catch((err) => {
              if (onErr) onErr(err);
            });
        };
      }
    });
  }

  window.google = {
    script: {
      run: buatRunner(null, null)
    }
  };
})();