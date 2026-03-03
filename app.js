// Cuando el DOM está listo, enganchamos los listeners
document.addEventListener('DOMContentLoaded', function () {
  const flipInner = document.getElementById('flipInner');
  const triggers = document.querySelectorAll('.flip-trigger');

  // Cualquier link con .flip-trigger alterna la clase "flipped" en la tarjeta
  triggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      flipInner.classList.toggle('flipped');
    });
  });
});
