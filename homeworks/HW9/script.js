const coursesContainer = document.getElementById('courses-container');
coursesArray.forEach(course => {
    const courseBlock = document.createElement('div');
    courseBlock.className = 'course-block';

    const titleBlock = document.createElement('div');
    titleBlock.className = 'title-block';
    titleBlock.textContent = course.title;

    const monthBlock = document.createElement('div');
    monthBlock.className = 'month-block';
    monthBlock.textContent = course.monthDuration;

    const hourBlock = document.createElement('div');
    hourBlock.className = 'hour-block';
    hourBlock.textContent = course.hourDuration;

    const modulesBlock = document.createElement('div');
    modulesBlock.className = 'modules-block';

    const modulesList = document.createElement('ul');

    course.modules.forEach(module => {

        const moduleItem = document.createElement('li');

        moduleItem.textContent = module;

        modulesList.appendChild(moduleItem);

    });
    modulesBlock.appendChild(modulesList);

    courseBlock.appendChild(titleBlock);
    courseBlock.appendChild(monthBlock);
    courseBlock.appendChild(hourBlock);
    courseBlock.appendChild(modulesBlock);

    coursesContainer.appendChild(courseBlock);
});
