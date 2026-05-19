*{
    function updateClock() {
        const now = new Date();

        const time = now.toLocaleTimeString("vi-VN");

        const date = now.toLocaleDateString("vi-VN");

        document.getElementById("time").innerHTML = time;

        document.getElementById("date").innerHTML = date;
      }

      setInterval(updateClock, 1000);

      updateClock();
}