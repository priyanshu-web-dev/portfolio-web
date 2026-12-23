export const getDeviceName = (userAgent="") =>{
  const ua = userAgent.trim().toLowerCase()
  
  if (ua.includes("android")) {
    return "Android Device";
  }

  if (ua.includes("iphone")) {
    return "iPhone";
  }

  if (ua.includes("ipad")) {
    return "iPad";
  }

  if (ua.includes("windows")) {
    if (ua.includes("edg")) {
      return "Edge on Windows";
    }

    if (ua.includes("chrome")) {
      return "Chrome on Windows";
    }

    if (ua.includes("firefox")) {
      return "Firefox on Windows";
    }

    return "Windows Device";
  }

  if (ua.includes("macintosh")) {
    return "Mac";
  }

  if (ua.includes("linux")) {
    return "Linux Device";
  }
  return "Unknown Device";
}