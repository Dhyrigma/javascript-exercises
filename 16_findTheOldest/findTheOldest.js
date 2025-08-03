const findTheOldest = function(oldest) {
    const currentYear = new Date().getFullYear();
    
    return oldest.reduce((oldestPerson, person) => {
        const age = (person.yearOfDeath || currentYear) - person.yearOfBirth;
        if (!oldestPerson || age > oldestPerson.age) {
            return { name: person.name, age: age };
        }
        return oldestPerson;
    }, null);
};

// Do not edit below this line
module.exports = findTheOldest;
