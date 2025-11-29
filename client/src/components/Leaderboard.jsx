import {useStudents} from '../hooks/useStudents';
import {LoadingState} from './LoadingState.jsx';
import {ErrorState} from "./ErrorState.jsx";
function Leaderboard(){
    const {rawStudents, loading, error} = useStudents();
    if (loading){
        return <LoadingState loading={"Loading leaderboard"}/>;
    }
    if (error){
        return <ErrorState error={error}/>;
    }

    return (

        <div>
            <div>
                Leaderboard
            </div>
            <ul>
                {rawStudents.map(student => (
                    <li key={student.id} className="text-white font-semibold p-4 border-amber-600 border">{student.name}</li>
                ))}
            </ul>
        </div>

    )
}

export { Leaderboard };