export const createUI = () => {
    // root
    const root = document.getElementById('root');

    // main
    const main = document.createElement('main');
    const container = document.createElement('div');
    container.id = 'container';

    // select
    const elementSelect = document.createElement('select');
    const optionRed = document.createElement('option');
    const optionGreen = document.createElement('option');
    const optionBlue = document.createElement('option');
    optionRed.setAttribute('value', 'red');
    optionGreen.setAttribute('value', 'green');
    optionBlue.setAttribute('value', 'blue');
    optionRed.textContent = 'Merah';
    optionGreen.tectContent = 'Hijau';
    optionBlue.textContent = 'blue';

    elementSelect.append(optionRed, optionGreen, optionBlue);
    container.append(elementSelect);
    main.append(container);

    root.append(main);
    return {main, container, elementSelect, optionRed, optionGreen, optionBlue, elementSelect}
}