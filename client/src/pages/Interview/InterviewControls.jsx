import Button from "../../components/ui/Button";

function InterviewControls({ submit, finish }) {

    return (

        <div className="flex gap-4 mt-8">
            <Button onClick={submit}>

                Submit Answer
                
            </Button>
            <Button
                className="bg-red-600 hover:bg-red-700"
                onClick={finish}>

                Finish Interview

            </Button>

        </div>

    );

}

export default InterviewControls;