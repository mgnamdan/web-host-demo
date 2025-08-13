document.addEventListener('DOMContentLoaded', () => {
    const root = new Audio('assets/do.mp3');
    const second = new Audio('assets/re.mp3');
    const third = new Audio('assets/mi.mp3');
    const fourth = new Audio('assets/fa.mp3');
    const fifth = new Audio('assets/sol.mp3');
    const sixth = new Audio('assets/la.mp3');
    const seventh = new Audio('assets/ti.mp3');

    const notes = [root, second, third, fourth, fifth, sixth, seventh];

    notes.forEach(note => {
        note.volume = 1;
        note.preload = 'auto';
        note.load();
    });

    const colors = ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'violet'];
    const noteMap = {
        'red': root,
        'orange': second,
        'yellow': third,
        'green': fourth,
        'blue': fifth,
        'indigo': sixth,
        'violet': seventh
    };

    const container = document.querySelector('#boxes');

    colors.forEach(color => {
        const bar = document.createElement('div');
        bar.className = 'box';
        bar.style.backgroundColor = color;
        container.appendChild(bar);

        bar.addEventListener('mouseover', () => {
            const sound = noteMap[color];
            sound.currentTime = 0;
            sound.play();
        });
    });

});