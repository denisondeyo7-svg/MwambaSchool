
function AddGallery() {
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
                <h2>Add Gallery</h2>
                <p>Upload photos to the school gallery.</p>
            </div>

            <form className="admin-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="gallery-image">Choose Image</label>
                    <input
                        type="file"
                        id="gallery-image"
                        name="image"
                        accept="image/*"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="gallery-description">
                        Image Description
                    </label>
                    <textarea
                        id="gallery-description"
                        name="description"
                        placeholder="Describe this gallery image..."
                        rows="5"
                        required
                    />
                </div>

                <button type="submit" className="admin-submit">
                    Add to Gallery
                </button>
            </form>
        </div>
    );
}

export default AddGallery;
