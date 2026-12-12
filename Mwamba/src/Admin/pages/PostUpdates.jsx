
function PostUpdates() {
    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);

        console.log({
            image: formData.get('image'),
            description: formData.get('description')
        });
    };

    return (
        <div className="admin-page">
            <div className="page-heading">
                <h2>Post Updates</h2>
                <p>Share the latest school news and announcements.</p>
            </div>

            <form className="admin-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="update-image">Choose Image</label>
                    <input
                        type="file"
                        id="update-image"
                        name="image"
                        accept="image/*"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="update-description">
                        Update Description
                    </label>
                    <textarea
                        id="update-description"
                        name="description"
                        placeholder="Write your school update..."
                        rows="5"
                        required
                    />
                </div>

                <button type="submit" className="admin-submit">
                    Publish Update
                </button>
            </form>
        </div>
    );
}

export default PostUpdates;
