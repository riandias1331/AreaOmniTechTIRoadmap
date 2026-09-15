const canViewproject = (user, project) => {
    return(
        user.role === 'admin' ||
        user.department === project.department ||
        (user.acessLevel >= project.accessLevel && project.team.includes(user.id))
    )
}

const updateProjectPolicy = (user, project) => {   
    return(
        user.role === 'admin' ||
        (user.role === "manager" && user.department === project.department) ||
        project.team.includes(user.id)
    )
}